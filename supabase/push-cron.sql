-- Agendador: roda a cada minuto e chama o site. Execute DEPOIS do deploy.
-- 1) Troque COLE_AQUI_O_CRON_SECRET pelo mesmo valor da variável CRON_SECRET da Vercel.
-- 2) Confira se o endereço do site está certo.
create extension if not exists pg_cron;
create extension if not exists pg_net with schema extensions;

select vault.create_secret('COLE_AQUI_O_CRON_SECRET', 'planner_cron_secret');

select cron.schedule(
  'planner-push',
  '* * * * *',
  $$
  select net.http_get(
    url := 'https://sereno-my-planner.vercel.app/api/cron/push',
    headers := jsonb_build_object(
      'Authorization',
      'Bearer ' || (select decrypted_secret from vault.decrypted_secrets where name = 'planner_cron_secret')
    )
  ) as request_id;
  $$
);
