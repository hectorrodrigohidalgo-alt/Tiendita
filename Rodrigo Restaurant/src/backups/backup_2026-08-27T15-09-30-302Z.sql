--
-- PostgreSQL database dump
--



-- Dumped from database version 17.6
-- Dumped by pg_dump version 17.11

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

ALTER TABLE IF EXISTS ONLY public.usuarios DROP CONSTRAINT IF EXISTS usuarios_id_rol_fkey;
ALTER TABLE IF EXISTS ONLY public.usuarios DROP CONSTRAINT IF EXISTS usuarios_id_empresa_fkey;
ALTER TABLE IF EXISTS ONLY public.sucursales DROP CONSTRAINT IF EXISTS sucursales_id_empresa_fkey;
ALTER TABLE IF EXISTS ONLY public.salas DROP CONSTRAINT IF EXISTS salas_id_sucursal_fkey;
ALTER TABLE IF EXISTS ONLY public.mesas DROP CONSTRAINT IF EXISTS mesas_id_salon_fkey;
ALTER TABLE IF EXISTS ONLY public.empresa DROP CONSTRAINT IF EXISTS empresa_id_usuario_fkey;
ALTER TABLE IF EXISTS ONLY public.asignacion_sucursal DROP CONSTRAINT IF EXISTS asignacion_sucursal_id_usuario_fkey;
ALTER TABLE IF EXISTS ONLY public.asignacion_sucursal DROP CONSTRAINT IF EXISTS asignacion_sucursal_id_sucursal_fkey;
ALTER TABLE IF EXISTS ONLY public.sucursales DROP CONSTRAINT IF EXISTS sucursales_pkey;
ALTER TABLE IF EXISTS ONLY public.salas DROP CONSTRAINT IF EXISTS salas_pkey;
ALTER TABLE IF EXISTS ONLY public.roles DROP CONSTRAINT IF EXISTS roles_pkey;
ALTER TABLE IF EXISTS ONLY public.mesas DROP CONSTRAINT IF EXISTS mesas_pkey;
ALTER TABLE IF EXISTS ONLY public.empresa DROP CONSTRAINT IF EXISTS empresa_pkey;
ALTER TABLE IF EXISTS ONLY public.asignacion_sucursal DROP CONSTRAINT IF EXISTS asignacion_sucursal_pkey;
ALTER TABLE IF EXISTS ONLY public.usuarios DROP CONSTRAINT IF EXISTS "Usuarios_pkey";
DROP TABLE IF EXISTS public.sucursales;
DROP TABLE IF EXISTS public.salas;
DROP TABLE IF EXISTS public.roles;
DROP TABLE IF EXISTS public.mesas;
DROP TABLE IF EXISTS public.empresa;
DROP TABLE IF EXISTS public.asignacion_sucursal;
DROP TABLE IF EXISTS public.usuarios;
DROP FUNCTION IF EXISTS public.crear_usuario_desde_auth();
DROP SCHEMA IF EXISTS public;
--
-- Name: public; Type: SCHEMA; Schema: -; Owner: -
--

CREATE SCHEMA public;


--
-- Name: SCHEMA public; Type: COMMENT; Schema: -; Owner: -
--

COMMENT ON SCHEMA public IS 'standard public schema';


--
-- Name: crear_usuario_desde_auth(); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.crear_usuario_desde_auth() RETURNS trigger
    LANGUAGE plpgsql SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
DECLARE
  v_id_rol bigint;
  v_id_usuario bigint;
  v_id_empresa bigint;
  v_id_sucursal bigint;
  v_id_sala bigint;
  v_id_mesa bigint;

  v_nombre_usuario text;

BEGIN

  --------------------------------------------------------
  -- 1. BUSCAR SI EL USUARIO YA EXISTE POR CORREO
  --------------------------------------------------------

  SELECT id
  INTO v_id_usuario
  FROM public.usuarios
  WHERE LOWER(correo) = LOWER(NEW.email)
  LIMIT 1;


  --------------------------------------------------------
  -- 2. SI YA EXISTE, SOLO ACTUALIZAR id_auth
  --------------------------------------------------------

  IF v_id_usuario IS NOT NULL THEN

    UPDATE public.usuarios
    SET id_auth = NEW.id
    WHERE id = v_id_usuario;

    RETURN NEW;

  END IF;


  --------------------------------------------------------
  -- 3. BUSCAR EL ROL SUPERADMIN
  --------------------------------------------------------

  SELECT id
  INTO v_id_rol
  FROM public.roles
  WHERE LOWER(nombre) = 'superadmin'
  LIMIT 1;


  --------------------------------------------------------
  -- 4. VALIDAR QUE EXISTA SUPERADMIN
  --------------------------------------------------------

  IF v_id_rol IS NULL THEN
    RAISE EXCEPTION
      'No existe el rol superadmin en public.roles';
  END IF;


  --------------------------------------------------------
  -- 5. OBTENER NOMBRE DEL USUARIO DESDE AUTH
  --------------------------------------------------------

  v_nombre_usuario := COALESCE(
    NEW.raw_user_meta_data ->> 'full_name',
    NEW.raw_user_meta_data ->> 'name',
    NEW.email
  );


  --------------------------------------------------------
  -- 6. CREAR USUARIO
  --------------------------------------------------------

  INSERT INTO public.usuarios (
    nombres,
    id_rol,
    correo,
    id_auth,
    telefono
  )
  VALUES (
    v_nombre_usuario,
    v_id_rol,
    NEW.email,
    NEW.id,
    NEW.phone
  )
  RETURNING id INTO v_id_usuario;


  --------------------------------------------------------
  -- 7. CREAR EMPRESA
  --------------------------------------------------------

  INSERT INTO public.empresa (
    nombre,
    id_usuario
  )
  VALUES (
    'Empresa de ' || v_nombre_usuario,
    v_id_usuario
  )
  RETURNING id INTO v_id_empresa;


  --------------------------------------------------------
  -- 8. ASIGNAR EMPRESA AL USUARIO
  --------------------------------------------------------

  UPDATE public.usuarios
  SET id_empresa = v_id_empresa
  WHERE id = v_id_usuario;


  --------------------------------------------------------
  -- 9. CREAR SUCURSAL PRINCIPAL
  --------------------------------------------------------

  INSERT INTO public.sucursales (
    nombre,
    direccion_fiscal,
    id_empresa,
    "delete"
  )
  VALUES (
    'Sucursal Principal',
    'Sin dirección fiscal',
    v_id_empresa,
    FALSE
  )
  RETURNING id INTO v_id_sucursal;


  --------------------------------------------------------
  -- 10. ASIGNAR USUARIO A LA SUCURSAL
  --------------------------------------------------------

  INSERT INTO public.asignacion_sucursal (
    id_sucursal,
    id_usuario
  )
  VALUES (
    v_id_sucursal,
    v_id_usuario
  );


  --------------------------------------------------------
  -- 11. CREAR SALA PRINCIPAL
  --------------------------------------------------------

  INSERT INTO public.salas (
    nombre,
    id_sucursal
  )
  VALUES (
    'Salón Principal',
    v_id_sucursal
  )
  RETURNING id INTO v_id_sala;


  --------------------------------------------------------
  -- 12. CREAR MESA INICIAL
  --------------------------------------------------------

  INSERT INTO public.mesas (
    nombre,
    id_salon,
    posicion,
    estado
  )
  VALUES (
    'Mesa 1',
    v_id_sala,
    jsonb_build_object("x",1,"y",1),
    'disponible'
  )
  RETURNING id INTO v_id_mesa;


  --------------------------------------------------------
  -- 13. FINALIZAR TRIGGER
  --------------------------------------------------------

  RETURN NEW;

END;
$$;


SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: usuarios; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.usuarios (
    id bigint NOT NULL,
    nombres text NOT NULL,
    id_rol bigint,
    correo text,
    fecharegistro date DEFAULT now(),
    estado text DEFAULT 'ACTIVO'::text,
    id_auth uuid DEFAULT gen_random_uuid(),
    id_empresa bigint,
    tema text DEFAULT 'ligth'::text,
    telefono text
);


--
-- Name: Usuarios_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

ALTER TABLE public.usuarios ALTER COLUMN id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public."Usuarios_id_seq"
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: asignacion_sucursal; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.asignacion_sucursal (
    id bigint NOT NULL,
    id_sucursal bigint,
    id_usuario bigint
);


--
-- Name: asignacion_sucursal_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

ALTER TABLE public.asignacion_sucursal ALTER COLUMN id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.asignacion_sucursal_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: empresa; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.empresa (
    id bigint NOT NULL,
    nombre text DEFAULT now() NOT NULL,
    id_usuario bigint
);


--
-- Name: empresa_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

ALTER TABLE public.empresa ALTER COLUMN id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.empresa_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: mesas; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.mesas (
    id bigint NOT NULL,
    nombre text NOT NULL,
    id_salon bigint,
    posicion json,
    estado text
);


--
-- Name: mesas_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

ALTER TABLE public.mesas ALTER COLUMN id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.mesas_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: roles; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.roles (
    id bigint NOT NULL,
    nombre text NOT NULL
);


--
-- Name: roles_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

ALTER TABLE public.roles ALTER COLUMN id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.roles_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: salas; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.salas (
    id bigint NOT NULL,
    nombre text NOT NULL,
    id_sucursal bigint
);


--
-- Name: salas_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

ALTER TABLE public.salas ALTER COLUMN id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.salas_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: sucursales; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.sucursales (
    id bigint NOT NULL,
    nombre text NOT NULL,
    direccion_fiscal text,
    id_empresa bigint,
    delete boolean
);


--
-- Name: sucursales_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

ALTER TABLE public.sucursales ALTER COLUMN id ADD GENERATED BY DEFAULT AS IDENTITY (
    SEQUENCE NAME public.sucursales_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: usuarios Usuarios_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.usuarios
    ADD CONSTRAINT "Usuarios_pkey" PRIMARY KEY (id);


--
-- Name: asignacion_sucursal asignacion_sucursal_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.asignacion_sucursal
    ADD CONSTRAINT asignacion_sucursal_pkey PRIMARY KEY (id);


--
-- Name: empresa empresa_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.empresa
    ADD CONSTRAINT empresa_pkey PRIMARY KEY (id);


--
-- Name: mesas mesas_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.mesas
    ADD CONSTRAINT mesas_pkey PRIMARY KEY (id);


--
-- Name: roles roles_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.roles
    ADD CONSTRAINT roles_pkey PRIMARY KEY (id);


--
-- Name: salas salas_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.salas
    ADD CONSTRAINT salas_pkey PRIMARY KEY (id);


--
-- Name: sucursales sucursales_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.sucursales
    ADD CONSTRAINT sucursales_pkey PRIMARY KEY (id);


--
-- Name: asignacion_sucursal asignacion_sucursal_id_sucursal_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.asignacion_sucursal
    ADD CONSTRAINT asignacion_sucursal_id_sucursal_fkey FOREIGN KEY (id_sucursal) REFERENCES public.sucursales(id) ON DELETE CASCADE;


--
-- Name: asignacion_sucursal asignacion_sucursal_id_usuario_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.asignacion_sucursal
    ADD CONSTRAINT asignacion_sucursal_id_usuario_fkey FOREIGN KEY (id_usuario) REFERENCES public.usuarios(id) ON DELETE CASCADE;


--
-- Name: empresa empresa_id_usuario_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.empresa
    ADD CONSTRAINT empresa_id_usuario_fkey FOREIGN KEY (id_usuario) REFERENCES public.usuarios(id) ON DELETE CASCADE;


--
-- Name: mesas mesas_id_salon_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.mesas
    ADD CONSTRAINT mesas_id_salon_fkey FOREIGN KEY (id_salon) REFERENCES public.salas(id) ON DELETE CASCADE;


--
-- Name: salas salas_id_sucursal_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.salas
    ADD CONSTRAINT salas_id_sucursal_fkey FOREIGN KEY (id_sucursal) REFERENCES public.sucursales(id) ON DELETE CASCADE;


--
-- Name: sucursales sucursales_id_empresa_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.sucursales
    ADD CONSTRAINT sucursales_id_empresa_fkey FOREIGN KEY (id_empresa) REFERENCES public.empresa(id) ON DELETE CASCADE;


--
-- Name: usuarios usuarios_id_empresa_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.usuarios
    ADD CONSTRAINT usuarios_id_empresa_fkey FOREIGN KEY (id_empresa) REFERENCES public.empresa(id) ON DELETE CASCADE;


--
-- Name: usuarios usuarios_id_rol_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.usuarios
    ADD CONSTRAINT usuarios_id_rol_fkey FOREIGN KEY (id_rol) REFERENCES public.roles(id) ON DELETE CASCADE;


--
-- PostgreSQL database dump complete
--





-- 🔥 AUTO TRIGGER AUTH (GENERADO)
DROP TRIGGER IF EXISTS trigger_crear_usuario ON auth.users;

CREATE TRIGGER trigger_crear_usuario
AFTER INSERT ON auth.users
FOR EACH ROW
EXECUTE FUNCTION public.crear_usuario_desde_auth();

